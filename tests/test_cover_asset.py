"""Regression checks for the delivered GLB, not just the browser override.
Run after tools/build_cover.py: python -m unittest discover -s tests -v
"""
import json, struct, unittest
from pathlib import Path
import numpy as np

ROOT=Path(__file__).resolve().parents[1]

class CoverAssetTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw=(ROOT/'model/tank-cover-smooth.glb').read_bytes()
        magic,version,length=struct.unpack_from('<4sII',cls.raw)
        assert magic==b'glTF' and version==2 and length==len(cls.raw)
        n,kind=struct.unpack_from('<I4s',cls.raw,12)
        assert kind==b'JSON'
        cls.g=json.loads(cls.raw[20:20+n])
        binary_length,kind=struct.unpack_from('<I4s',cls.raw,20+n)
        assert kind==b'BIN\0'
        cls.binary=cls.raw[28+n:28+n+binary_length]

    def array(self,i):
        a=self.g['accessors'][i];v=self.g['bufferViews'][a['bufferView']]
        width={'VEC3':3,'VEC2':2,'SCALAR':1}[a['type']]
        dtype={5126:'<f4',5125:'<u4'}[a['componentType']]
        offset=v.get('byteOffset',0)+a.get('byteOffset',0)
        return np.frombuffer(self.binary,dtype=dtype,count=a['count']*width,offset=offset).reshape(-1,width)

    def test_one_consistent_exterior(self):
        m=self.g['materials'][0]
        self.assertEqual(m['name'],'Uniform smooth carbon exterior')
        self.assertNotIn('metallicRoughnessTexture',m['pbrMetallicRoughness'])
        self.assertEqual(m['pbrMetallicRoughness']['roughnessFactor'],.32)
        self.assertLessEqual(m['normalTexture']['scale'],.1)
        self.assertEqual(m['extensions']['KHR_materials_clearcoat']['clearcoatFactor'],1)

    def test_no_marked_photo_in_export(self):
        for image,source in zip(self.g['images'],['cf-color.jpg','cf-normal.jpg']):
            view=self.g['bufferViews'][image['bufferView']]
            data=self.binary[view['byteOffset']:view['byteOffset']+view['byteLength']]
            self.assertEqual(data,(ROOT/'img'/source).read_bytes())
        self.assertEqual(len(self.g['images']),2)

    def test_smooth_unit_normals_and_finite_vertices(self):
        attrs=self.g['meshes'][0]['primitives'][0]['attributes']
        p=self.array(attrs['POSITION']);n=self.array(attrs['NORMAL'])
        self.assertTrue(np.isfinite(p).all())
        self.assertTrue(np.isfinite(n).all())
        self.assertTrue(np.allclose(np.linalg.norm(n,axis=1),1,atol=1e-5))

    def test_manifold_consistent_triangles(self):
        p=self.g['meshes'][0]['primitives']
        tris=np.concatenate([self.array(x['indices']).reshape(-1,3) for x in p])
        edges=np.concatenate([tris[:,[0,1]],tris[:,[1,2]],tris[:,[2,0]]])
        _,inverse,counts=np.unique(np.sort(edges,axis=1),axis=0,return_inverse=True,return_counts=True)
        self.assertTrue((counts==2).all())
        self.assertTrue((np.bincount(inverse,weights=np.where(edges[:,0]<edges[:,1],1,-1))==0).all())

    def test_legacy_link_and_scale_warning(self):
        self.assertEqual(self.raw,(ROOT/'model/tank-cover-photo.glb').read_bytes())
        self.assertIn('UNMEASURED',self.g['extras']['scale'])
        self.assertIn('manufacturing',self.g['extras']['notFor'])

    def test_obj_has_smooth_normals(self):
        lines=(ROOT/'model/tank-cover-photo.obj').read_text().splitlines()
        self.assertIn('s 1',lines)
        self.assertEqual(sum(x.startswith('v ') for x in lines),sum(x.startswith('vn ') for x in lines))
        self.assertTrue(all('//' in x for x in lines if x.startswith('f ')))

if __name__=='__main__':unittest.main()
